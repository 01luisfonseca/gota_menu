import { expect, it } from "vite-plus/test";
import { crearLimite, ipVisitante } from "./limite";

it("frena solo a la IP que pasa el tope, hasta la siguiente ventana", () => {
  const limite = crearLimite(2, 60_000);
  expect(limite("a", 0)).toBe(0);
  expect(limite("a", 1_000)).toBe(0);
  expect(limite("a", 10_000)).toBe(50);
  expect(limite("b", 10_000)).toBe(0);
  expect(limite("a", 60_000)).toBe(0);
});

it("ignora las IP que el visitante agrega al comienzo", () => {
  expect(ipVisitante("9.9.9.9, 1.1.1.1", 0)).toBe("1.1.1.1");
  expect(ipVisitante("9.9.9.9, 1.1.1.1, 2.2.2.2", 1)).toBe("1.1.1.1");
  expect(ipVisitante("1.1.1.1", 1)).toBe("1.1.1.1");
  expect(ipVisitante(undefined, 1)).toBe("desconocida");
});
