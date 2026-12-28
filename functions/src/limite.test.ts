import { expect, it } from "vite-plus/test";
import { crearLimite, leerIps } from "./limite";

it("frena solo a la IP que pasa el tope, hasta la siguiente ventana", () => {
  const limite = crearLimite(2, 60_000);
  expect(limite("a", 0)).toBe(0);
  expect(limite("a", 1_000)).toBe(0);
  expect(limite("a", 10_000)).toBe(50);
  expect(limite("b", 10_000)).toBe(0);
  expect(limite("a", 60_000)).toBe(0);
});

it("ignora las IP que el visitante agrega al comienzo", () => {
  expect(leerIps("9.9.9.9, 1.1.1.1, 2.2.2.2", 1)).toEqual({
    visitante: "1.1.1.1",
    conexion: "2.2.2.2",
  });
  expect(leerIps("1.1.1.1", 1)).toEqual({ visitante: "1.1.1.1", conexion: "1.1.1.1" });
  expect(leerIps(undefined, 1).visitante).toBe("desconocida");
});

it("la conexión no cambia aunque una llamada directa invente la IP del visitante", () => {
  const conexiones = ["9.9.9.1, 1.1.1.1", "9.9.9.2, 1.1.1.1"].map((c) => leerIps(c, 1).conexion);
  expect(conexiones).toEqual(["1.1.1.1", "1.1.1.1"]);
});
