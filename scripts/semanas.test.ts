import { expect, it } from "vite-plus/test";
import { leerSemanas } from "./semanas.ts";
import { validar } from "./validar.ts";

it("las semanas del repositorio se pueden publicar", () => {
  expect(leerSemanas().length).toBeGreaterThan(0);
});

it("rechaza una semana incompleta", () => {
  const [semana] = leerSemanas();
  const dias = semana.dias.slice(0, 6);
  dias[2] = { ...dias[2], almuerzo: "" };
  const mercado = [...semana.mercado, semana.mercado[0]];
  expect(validar("otra.json", { ...semana, inicio: "2026-12-29", dias, mercado })).toEqual([
    "el archivo debe llamarse 2026-12-29.json",
    "2026-12-29 no es un lunes",
    "debe tener siete días",
    "al día 3 le falta almuerzo",
    "hay productos repetidos",
  ]);
});
