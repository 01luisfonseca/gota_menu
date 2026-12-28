import type { Semana } from "../src/lib/menu.ts";

const COMIDAS = ["desayuno", "almuerzo", "merienda"] as const;

/** Problemas que impiden publicar una semana. Vacío si está bien. */
export function validar(archivo: string, semana: Semana): string[] {
  const errores: string[] = [];
  const { inicio, dias, mercado } = semana;
  if (archivo !== `${inicio}.json`) errores.push(`el archivo debe llamarse ${inicio}.json`);

  const fecha = new Date(`${inicio}T00:00:00Z`);
  if (Number.isNaN(fecha.getTime()) || fecha.getUTCDay() !== 1) {
    errores.push(`${inicio} no es un lunes`);
  }

  if (dias?.length !== 7) errores.push("debe tener siete días");
  dias?.forEach((dia, i) => {
    for (const comida of COMIDAS) {
      if (!dia[comida]) errores.push(`al día ${i + 1} le falta ${comida}`);
    }
  });

  // El nombre identifica cada casilla del mercado.
  const nombres = mercado?.flatMap((g) => g.productos.map((p) => p.nombre)) ?? [];
  if (nombres.length === 0) errores.push("falta el mercado");
  if (new Set(nombres).size !== nombres.length) errores.push("hay productos repetidos");
  return errores;
}
