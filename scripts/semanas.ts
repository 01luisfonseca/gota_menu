import { readFileSync, readdirSync } from "node:fs";
import type { Semana } from "../src/lib/menu.ts";
import { validar } from "./validar.ts";

const CARPETA = new URL("../semanas/", import.meta.url);

/** Lee las semanas de `semanas/`. Falla si alguna tiene errores. */
export function leerSemanas(): Semana[] {
  const errores: string[] = [];
  const semanas = readdirSync(CARPETA)
    .filter((archivo) => archivo.endsWith(".json"))
    .map((archivo) => {
      const semana = JSON.parse(readFileSync(new URL(archivo, CARPETA), "utf8")) as Semana;
      errores.push(...validar(archivo, semana).map((error) => `${archivo}: ${error}`));
      return semana;
    });
  if (errores.length > 0) throw new Error(errores.join("\n"));
  return semanas;
}
