import { describe, expect, it } from "vite-plus/test";
import {
  cantidadPara,
  diaDeSemana,
  leerFecha,
  posicionInicial,
  rangoSemana,
  semanaRelativa,
} from "./formato";
import { SEMANAS } from "./menu";

const semanas = [{ inicio: "2026-12-28" }, { inicio: "2027-01-04" }, { inicio: "2027-01-18" }];

describe("fechas", () => {
  it("nombra ambos meses solo cuando la semana los cruza", () => {
    expect(rangoSemana("2026-12-28")).toBe("28 de diciembre al 3 de enero");
    expect(rangoSemana("2027-01-04")).toBe("4 al 10 de enero");
  });

  it("ubica la semana respecto a hoy, también en domingo", () => {
    const domingo = new Date(2027, 0, 3, 22);
    expect(semanaRelativa("2026-12-28", domingo)).toBe("Esta semana");
    expect(semanaRelativa("2027-01-04", domingo)).toBe("Próxima semana");
    expect(semanaRelativa("2026-12-21", domingo)).toBe("Semana pasada");
    expect(semanaRelativa("2027-01-18", domingo)).toBe("En 3 semanas");
  });

  it("abre en hoy, o en la semana publicada más cercana", () => {
    expect(posicionInicial(semanas, new Date(2026, 11, 27))).toEqual({ semana: 0, dia: 0 });
    expect(posicionInicial(semanas, new Date(2027, 0, 3, 23))).toEqual({ semana: 0, dia: 6 });
    expect(posicionInicial(semanas, new Date(2027, 0, 13))).toEqual({ semana: 2, dia: 0 });
    expect(posicionInicial(semanas, new Date(2027, 5, 1))).toEqual({ semana: 2, dia: 0 });
  });
});

describe("cantidades", () => {
  it("multiplica por personas y ajusta la unidad", () => {
    const huevos = { nombre: "Huevos", cantidad: 15, unidad: "u" } as const;
    const pollo = { nombre: "Pollo", cantidad: 400, unidad: "g" } as const;
    const arepas = { nombre: "Arepas", cantidad: 1, unidad: "paq" } as const;
    expect(cantidadPara(huevos, 2)).toBe("30 unidades");
    expect(cantidadPara(pollo, 1)).toBe("400 g");
    expect(cantidadPara(pollo, 3)).toBe("1,2 kg");
    expect(cantidadPara(arepas, 1)).toBe("1 paquete");
    expect(cantidadPara(arepas, 2)).toBe("2 paquetes");
    expect(cantidadPara({ nombre: "Brócoli" }, 4)).toBe("al gusto");
  });
});

describe("semanas publicadas", () => {
  it("empiezan en lunes, tienen siete días y van en orden", () => {
    for (const semana of SEMANAS) {
      expect(diaDeSemana(leerFecha(semana.inicio))).toBe(0);
      expect(semana.dias).toHaveLength(7);
    }
    const inicios = SEMANAS.map((s) => s.inicio);
    expect(inicios).toEqual([...new Set(inicios)].sort());
  });

  it("no repiten productos, porque el nombre identifica cada casilla", () => {
    for (const semana of SEMANAS) {
      const nombres = semana.mercado.flatMap((g) => g.productos.map((p) => p.nombre));
      expect(new Set(nombres).size).toBe(nombres.length);
    }
  });
});
